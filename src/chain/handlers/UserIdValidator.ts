import { AbstractHandler } from "../AbstractHandler";
import { DataRecord, AccessLogRecord } from "../../models/DataRecord";

export class UserIdValidator extends AbstractHandler {
  protected process(record: DataRecord): DataRecord {
    const r = record as AccessLogRecord;
    if (!r.userId || typeof r.userId !== "string" || r.userId.trim() === "") {
      throw new Error("Invalid userId");
    }
    return r;
  }
}
