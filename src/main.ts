import * as fs from "fs/promises";
import { buildAccessLogChain } from "./chain/chains/AccessLogChain";
import { buildTransactionChain } from "./chain/chains/TransactionChain";
import { buildSystemErrorChain } from "./chain/chains/SystemErrorChain";
import { ProcessingMediator } from "./mediator/ProcessingMediator";
import { AccessLogWriter } from "./mediator/writers/AccessLogWriter";
import { TransactionWriter } from "./mediator/writers/TransactionWriter";
import { ErrorLogWriter } from "./mediator/writers/ErrorLogWriter";
import { RejectedWriter } from "./mediator/writers/RejectedWriter";
import { DataRecord } from "./models/DataRecord";

const handlerMap = {
  access_log: buildAccessLogChain,
  transaction: buildTransactionChain,
  system_error: buildSystemErrorChain,
};

async function main() {
  // зчитування даних
  const raw = await fs.readFile("src/data/records.json", "utf-8");
  const records: DataRecord[] = JSON.parse(raw);

  // створення mediator
  const mediator = new ProcessingMediator(
    new AccessLogWriter(),
    new TransactionWriter(),
    new ErrorLogWriter(),
    new RejectedWriter()
  );

  // counters
  let success = 0;
  let rejected = 0;

  // цикл по records
  for (const rec of records) {
    const factory = (handlerMap as any)[rec.type];
    if (!factory) {
      mediator.onRejected(rec, `Unknown record type: ${rec.type}`);
      rejected++;
      continue;
    }

    const handler = factory();

    try {
      const processed = handler.handle(rec);
      mediator.onSuccess(processed);
      success++;
    } catch (e: any) {
      mediator.onRejected(rec, e?.message || "Unknown error");
      rejected++;
    }
  }

  // finalize
  await mediator.finalize();

  console.log(`[INFO] Завантажено записів: ${records.length}`);
  console.log(`[INFO] Успішно оброблено: ${success}`);
  console.log(`[WARN] Відхилено з помилками: ${rejected}`);
  console.log(`[INFO] Звіт збережено у директорії src/output/`);
}

main();
