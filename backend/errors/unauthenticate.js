import { StatusCodes } from "http-status-codes";

import CustomeAPIError from "./custom-error";
class UnauthenicatedError extends CustomeAPIError {
  consturtor(message) {
    super(message);
    this.statuscode = StatusCodes.UNAUTHORIZED;
  }
}

export default UnauthenicatedError;
