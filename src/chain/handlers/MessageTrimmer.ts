import { AbstractHandler } from "../AbstractHandler";
import { DataRecord, SystemErrorRecord } from "../../models/DataRecord";

export class MessageTrimmer extends AbstractHandler {
  protected process(record: DataRecord): DataRecord {
    const r = record as SystemErrorRecord;
    if (typeof r.message !== "string") {
      throw new Error("Invalid message");
    }
    const trimmed = r.message.trim();
    const cut = trimmed.length > 255 ? trimmed.slice(0, 255) : trimmed;
    return { ...r, message: cut } as SystemErrorRecord;
  }
}
