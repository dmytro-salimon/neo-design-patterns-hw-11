import { AbstractHandler } from "../AbstractHandler";
import { DataRecord, SystemErrorRecord } from "../../models/DataRecord";

const allowed = ["info", "warning", "critical"] as const;

export class LevelValidator extends AbstractHandler {
  protected process(record: DataRecord): DataRecord {
    const r = record as SystemErrorRecord;
    if (!r.level || !allowed.includes(r.level)) {
      throw new Error("Invalid level");
    }
    return r;
  }
}
