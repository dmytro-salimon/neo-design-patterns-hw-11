import { AbstractHandler } from "../AbstractHandler";
import { DataRecord, TransactionRecord } from "../../models/DataRecord";

export class CurrencyNormalizer extends AbstractHandler {
  protected process(record: DataRecord): DataRecord {
    const r = record as TransactionRecord;
    if (!r.currency || typeof r.currency !== "string") {
      throw new Error("Invalid currency");
    }
    return { ...r, currency: r.currency.toUpperCase() } as TransactionRecord;
  }
}
