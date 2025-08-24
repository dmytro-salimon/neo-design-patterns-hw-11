import { AbstractHandler } from "../AbstractHandler";
import { DataRecord } from "../../models/DataRecord";

export class TimestampParser extends AbstractHandler {
  protected process(record: DataRecord): DataRecord {
    if (!record.timestamp || typeof record.timestamp !== "string") {
      throw new Error("Invalid timestamp");
    }
    const d = new Date(record.timestamp);
    if (isNaN(d.getTime())) {
      throw new Error("Invalid timestamp");
    }
    return { ...record, timestamp: d.toISOString() };
  }
}
