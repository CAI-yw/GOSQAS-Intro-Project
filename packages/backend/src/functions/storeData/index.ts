import {
  app,
  HttpRequest,
  HttpResponseInit,
  InvocationContext,
} from "@azure/functions";
import { storeData } from "../../edgeFunctions";

interface StoreRequestBody {
  blobName: string;
  data: {
    name: string;
    date_of_birth: string;
    sex: string;
    address: string;
    phone_number: number;
  };
}

app.http("store-data", {
  methods: ["POST"],
  route: "store-data",
  authLevel: "anonymous",
  handler: async (
    req: HttpRequest,
    _ctx: InvocationContext
  ): Promise<HttpResponseInit> => {
    try {
      const body = (await req.json()) as StoreRequestBody;

      if (!body?.blobName || !body?.data) {
        return {
          status: 400,
          jsonBody: { success: false, error: "Missing blobName or data" },
        };
      }

      // ✅ Convert date_of_birth (string → Date)
      await storeData(body.blobName, {
        ...body.data,
        date_of_birth: new Date(body.data.date_of_birth),
      });

      return {
        status: 200,
        jsonBody: { success: true },
      };
    } catch (error: any) {
      return {
        status: 500,
        jsonBody: { success: false, error: error.message },
      };
    }
  },
});
