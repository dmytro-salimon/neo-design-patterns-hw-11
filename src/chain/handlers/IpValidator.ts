import { AbstractHandler } from "../AbstractHandler";
import { DataRecord, AccessLogRecord } from "../../models/DataRecord";

const ipv4Regex =
  /^(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;

export class IpValidator extends AbstractHandler {
  protected process(record: DataRecord): DataRecord {
    const r = record as AccessLogRecord;
    if (!r.ip || typeof r.ip !== "string" || !ipv4Regex.test(r.ip)) {
      throw new Error("Invalid IP");
    }
    return r;
  }
}
