import type {
  RetoolFile,
  RetoolFileStorageObject,
  RetoolFileFolderAsResource,
  DeleteResult,
  RetoolPresignedUpload
} from './_types'

/**
 * Retool Storage client for managing files and folders.
 *
 * To upload a file the user picked in the browser, write the flow in app code:
 *
 * 1. A backend function that calls `startPresignedUpload` and returns the reservation.
 * 2. Browser code that POSTs the picked `File` to the reservation's `uploadUrl`.
 * 3. A backend function that calls `confirmPresignedUpload` with the reservation's `fileId`.
 *
 * The step 2 POST can only run in the browser: a backend function cannot fetch `uploadUrl`.
 * Step 1 can be test-run from the editor (each run reserves that file name until cleanup,
 * so test with a throwaway name); step 2 cannot; step 3 only succeeds after step 2's POST.
 *
 * Rules:
 *
 * - The presigned flow takes any file up to the 40MB cap and is
 *   the right default for files the user picked. A small file (as a rough guide, at or under
 *   about 512KB) can also go through `upload` as base64 inside a backend function: one call,
 *   no browser POST, and it works without the organization's CSP and bucket-CORS setup. Pick
 *   whichever fits the app, and reject files over the cap before calling anything.
 * - On the POST, append every `uploadFields` entry first, then the raw `File` last under
 *   the field name `file`; never base64.
 * - Call step 1 when the upload starts, not when the file is picked: the POST and the
 *   confirm must both land within 10 minutes of reserving.
 * - POST with `fetch` (simplest), or with `XMLHttpRequest` when the app should show upload
 *   progress; the bytes are identical either way.
 * - If the POST fails, the reservation keeps holding the file name: a same-name retry is
 *   rejected until it expires (10 minutes) and a periodic cleanup
 *   job removes it. Reserve again under a different name.
 * - A network error on the POST usually means the organization's app CSP settings
 *   (`connect-src`) do not include the storage origin, or the bucket's CORS does not allow
 *   the page origin. Neither can be fixed in app code; tell the user an admin needs to
 *   update them.
 * - `read` and `download` buffer the whole file in the function as base64. Files larger
 *   than about 12MB may fail with an out-of-memory error: check
 *   `sizeBytes` from `list` first and tell the user when a file is too large to open.
 *
 * @example
 * // List files
 * const files = await myRetoolStorage.list()
 *
 * @example
 * // Upload a file
 * const file = await myRetoolStorage.upload({
 *   fileName: 'report.csv',
 *   data: btoa('name,age\nAlice,30\nBob,25'),
 *   mimeType: 'text/csv'
 * })
 *
 * @example
 * // Read a file
 * const fileData = await myRetoolStorage.read({ fileId: 'abc-123' })
 * const contents = atob(fileData.data.base64Data)
 */
export interface RetoolStorageClient<Name extends string> {
  readonly __type: Name
  /**
   * List files in Retool Storage.
   *
   * @param params.folderName - Folder to list files from (omit for root)
   * @param params.pageSize - Number of files per page
   * @param params.pageNumber - Page number (1-based)
   */
  list(params?: {
    folderName?: string
    pageSize?: number
    pageNumber?: number
  }): Promise<{ data: RetoolFile[] }>

  /**
   * List folders in Retool Storage.
   *
   * @param params.pageSize - Number of folders per page
   * @param params.pageNumber - Page number (1-based)
   */
  listFolders(params?: {
    pageSize?: number
    pageNumber?: number
  }): Promise<{ data: RetoolFileFolderAsResource[] }>

  /**
   * Read a file's contents.
   *
   * Buffers the entire file in this function as base64, so it only works for
   * files small enough to fit in the function's memory. Larger files fail with
   * an out-of-memory error. Check `sizeBytes` from `list` before reading and
   * tell the user when a file is too large to open.
   *
   * @param params.fileId - Opaque file ID obtained from list
   */
  read(params: {
    fileId: string
  }): Promise<{ data: RetoolFileStorageObject }>

  /**
   * Download a file's contents.
   *
   * Buffers the entire file in this function as base64, so it only works for
   * files small enough to fit in the function's memory. Larger files fail with
   * an out-of-memory error. Check `sizeBytes` from `list` before reading and
   * tell the user when a file is too large to open.
   *
   * @param params.fileId - Opaque file ID obtained from list
   */
  download(params: {
    fileId: string
  }): Promise<{ data: RetoolFileStorageObject }>

  /**
   * Upload a file to Retool Storage.
   *
   * Use this for bytes already in the function, or for a small picked file sent as
   * base64; the presigned upload flow documented on `RetoolStorageClient` is the default
   * for files the user picked in the browser.
   *
   * @param params.fileName - Name of the uploaded file
   * @param params.data - File contents as base64 encoded string
   * @param params.folderName - Folder to upload to (created if missing; omit for root)
   * @param params.mimeType - MIME type of the file
   * @param params.shouldOverwriteOnNameCollision - Overwrite if a file with the same name exists (default false)
   * @param params.isPublic - Make the file publicly accessible (default false, use with caution)
   */
  upload(params: {
    fileName: string
    data: string
    folderName?: string
    mimeType?: string
    shouldOverwriteOnNameCollision?: boolean
    isPublic?: boolean
  }): Promise<{ data: RetoolFile }>

  /**
   * Reserve a presigned upload, the default path for a file the user picked in the
   * browser. Returns the `fileId`, a presigned POST `uploadUrl` plus the
   * `uploadFields` to send with it; `confirmPresignedUpload` finalizes the file after
   * the browser POST. The URL expires in 10 minutes and the POST policy caps
   * the upload at 40MB. A name collision in the target folder is rejected;
   * presigned upload never overwrites an existing file.
   *
   * @param params.fileName - Name of the file to upload
   * @param params.mimeType - MIME type of the file (e.g. text/plain, image/png); pins the content type S3 accepts
   * @param params.folderName - Folder to upload to (created if missing; omit for root)
   * @param params.isPublic - Make the file publicly accessible (default false, use with caution)
   *
   * @example
   * // In a backend function: reserve the upload
   * const { data: reservation } = await myRetoolStorage.startPresignedUpload({ fileName: 'report.csv' })
   */
  startPresignedUpload(params: {
    fileName: string
    mimeType?: string
    folderName?: string
    isPublic?: boolean
  }): Promise<{ data: RetoolPresignedUpload }>

  /**
   * Confirm a presigned upload started by `startPresignedUpload`. Call it after the
   * browser's POST to `uploadUrl` succeeds: it copies the uploaded bytes to their stable
   * storage location, records the real size, and makes the file visible to list/read. The
   * file keeps the name passed to `startPresignedUpload`. Rejects if the POST never landed
   * (`Upload not yet completed`), or if the upload was already confirmed or has expired.
   *
   * @param params.fileId - The fileId returned by startPresignedUpload
   */
  confirmPresignedUpload(params: {
    fileId: string
  }): Promise<{ data: RetoolFile }>

  /**
   * Delete a file.
   *
   * @param params.fileId - Opaque file ID obtained from list
   */
  delete(params: {
    fileId: string
  }): Promise<{ data: DeleteResult }>

  /**
   * Rename a file.
   *
   * @param params.fileId - Opaque file ID obtained from list
   * @param params.fileName - New name for the file
   */
  rename(params: {
    fileId: string
    fileName: string
  }): Promise<{ data: RetoolFile }>

  /**
   * Set a file's public access.
   * Be careful when making files public.
   *
   * @param params.fileId - Opaque file ID obtained from list
   * @param params.isPublic - Whether the file should be publicly accessible
   */
  publicAccess(params: {
    fileId: string
    isPublic: boolean
  }): Promise<{ data: RetoolFile }>

  /**
   * Move a file to a different folder.
   *
   * @param params.fileId - Opaque file ID obtained from list
   * @param params.folderName - Target folder name (created if missing)
   */
  move(params: {
    fileId: string
    folderName: string
  }): Promise<{ data: RetoolFile }>

  /**
   * Create a new folder.
   *
   * @param params.folderName - Name of the new folder
   */
  makeFolder(params: {
    folderName: string
  }): Promise<{ data: RetoolFileFolderAsResource }>

  /**
   * Delete a folder.
   *
   * @param params.folderName - Name of the folder to delete
   */
  deleteFolder(params: {
    folderName: string
  }): Promise<{ data: DeleteResult }>

  /**
   * Rename a folder.
   *
   * @param params.folderName - Current name of the folder
   * @param params.newFolderName - New name for the folder
   */
  renameFolder(params: {
    folderName: string
    newFolderName: string
  }): Promise<{ data: RetoolFileFolderAsResource }>
}
