import { StatusCodes } from "http-status-codes";
import CustomeAPIError from "./custom-error";

class NotFoundError extends CustomeAPIError {
  constructor(message) {
    super(message);
  }
}

export default NotFoundError;
