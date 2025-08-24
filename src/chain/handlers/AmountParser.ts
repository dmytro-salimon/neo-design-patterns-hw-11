import { AbstractHandler } from "../AbstractHandler";
import { DataRecord, TransactionRecord } from "../../models/DataRecord";

export class AmountParser extends AbstractHandler {
  protected process(record: DataRecord): DataRecord {
    const r = record as TransactionRecord;
    const amount =
      typeof r.amount === "string" ? parseFloat(r.amount) : r.amount;
    if (typeof amount !== "number" || isNaN(amount)) {
      throw new Error("Invalid amount");
    }
    return { ...r, amount } as TransactionRecord;
  }
}
