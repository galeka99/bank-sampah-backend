export default class AppException extends Error {
  private _status: number
  private _message: string

  constructor(status = 500, message = 'An error occured on the server') {
    super(message)

    this._status = status
    this._message = message
  }

  public get status() {
    return this._status
  }

  public get message() {
    return this._message
  }
}
