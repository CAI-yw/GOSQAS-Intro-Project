import { describe, it, expect, vi, beforeEach } from "vitest";
import { storeData } from "../../src/edgeFunctions";

const uploadSpy = vi.fn().mockResolvedValue(undefined);

vi.mock("@azure/storage-blob", () => {
  class FakeBlockBlobClient {
    upload = uploadSpy;
  }
  class FakeContainerClient {
    getBlockBlobClient() {
      return new FakeBlockBlobClient();
    }
    createIfNotExists() {}
  }
  class StorageSharedKeyCredential {
    constructor(_a: string, _b: string) {}
  }
  return { ContainerClient: FakeContainerClient, StorageSharedKeyCredential };
});

describe("storeData (unit)", () => {
  beforeEach(() => uploadSpy.mockClear());

  it("uploads JSON payload to the target blob", async () => {
    await storeData("user-123", {
      name: "Woody XI",
      date_of_birth: new Date("1995-12-20"),
      sex: "Male",
      address: "123 East St",
      phone_number: 7781123455,
    });

    expect(uploadSpy).toHaveBeenCalledTimes(1);
    const [body, len] = uploadSpy.mock.calls[0];
    expect(typeof body).toBe("string");
    expect(len).toBe((body as string).length);

    const parsed = JSON.parse(body as string);
    expect(parsed.name).toBe("Woody XI");
  });
});
