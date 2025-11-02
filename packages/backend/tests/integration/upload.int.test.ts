import { describe, it, expect, beforeAll } from "vitest";
import type { HttpRequest } from "@azure/functions";
import { storeDataHandler } from "../../src/functions/storeData/index";
import {
  StorageSharedKeyCredential,
  ContainerClient,
} from "@azure/storage-blob";

const accountName =
  process.env.AZURE_STORAGE_ACCOUNT_NAME || "devstoreaccount1";
const accountKey =
  process.env.AZURE_STORAGE_ACCOUNT_KEY ||
  "Eby8vdM02xNOcqFlqUwJPLlmEtlCDXJ1OUzFT50uSRZ6IFsuFq1F4AzsXrhH9r2+EHBh8h/2w==";

const baseUrl =
  accountName === "devstoreaccount1"
    ? `http://127.0.0.1:10000/devstoreaccount1`
    : `https://${accountName}.blob.core.windows.net`;

const cred = new StorageSharedKeyCredential(accountName, accountKey);
const container = new ContainerClient(`${baseUrl}/profile`, cred);

beforeAll(async () => {
  await container.createIfNotExists();
});

function makeReq(body: unknown): HttpRequest {
  return {
    method: "POST",
    url: "http://localhost/test",
    headers: new Map([["content-type", "application/json"]]) as any,
    query: new Map() as any,
    params: {} as any,
    body,
    json: async () => body,
    text: async () => JSON.stringify(body),
  } as unknown as HttpRequest;
}

describe("store-data (integration w/ Azurite)", () => {
  it("returns 200 and actually creates blob", async () => {
    const blobName = `user-it-${Date.now()}`;
    const res = await storeDataHandler(
      makeReq({
        blobName,
        data: {
          name: "Woody XI",
          date_of_birth: "1995-12-20",
          sex: "Male",
          address: "111 east Ave",
          phone_number: 7781234567,
        },
      }),
      {} as any
    );

    expect(res.status).toBe(200);

    const block = container.getBlockBlobClient(blobName);
    const head = await block.getProperties();
    expect((head.contentLength ?? 0) > 0).toBe(true);

    await block.delete();
  });
});
