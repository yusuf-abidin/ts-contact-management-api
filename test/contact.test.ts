import { ContactTest, UserTest } from "./test-util";
import supertest from "supertest";
import { web } from "../src/application/web";
import { logger } from "../src/application/logging";

describe("POST /api/contacts", () => {
  beforeEach(async () => {
    await UserTest.create();
  });

  afterEach(async () => {
    await ContactTest.deleteAll();
    await UserTest.delete();
  });

  it("should create new contact", async () => {
    const response = await supertest(web)
      .post("/api/contacts")
      .set("X-API-TOKEN", "test")
      .send({
        first_name: "Yusuf",
        last_name: "Abidin",
        email: "yusufabidin@example.com",
        phone: "026452849673",
      });

    logger.debug(response.body);
    expect(response.status).toBe(200);
    expect(response.body.data.id).toBeDefined();
    expect(response.body.data.first_name).toBe("Yusuf");
    expect(response.body.data.last_name).toBe("Abidin");
    expect(response.body.data.email).toBe("yusufabidin@example.com");
    expect(response.body.data.phone).toBe("026452849673");
  });

  it("should reject create new contact if data is invalid", async () => {
    const response = await supertest(web)
      .post("/api/contacts")
      .set("X-API-TOKEN", "test")
      .send({
        first_name: "",
        last_name: "",
        email: "yusufabidin",
        phone: "0264528496739283649263932",
      });

    logger.debug(response.body);
    expect(response.status).toBe(400);
    expect(response.body.errors).toBeDefined();
  });
});

describe("GET /api/contacts/:contactId", () => {
  beforeEach(async () => {
    await UserTest.create();
    await ContactTest.create();
  });

  afterEach(async () => {
    await ContactTest.deleteAll();
    await UserTest.delete();
  });

  it("should be able get contact", async () => {
    const contact = await ContactTest.get();
    const response = await supertest(web)
      .get(`/api/contacts/${contact.id}`)
      .set("X-API-TOKEN", "test");

    logger.debug(response.body);
    expect(response.status).toBe(200);
    expect(response.body.data.id).toBeDefined();
    expect(response.body.data.first_name).toBe(contact.first_name);
    expect(response.body.data.last_name).toBe(contact.last_name);
    expect(response.body.data.email).toBe(contact.email);
    expect(response.body.data.phone).toBe(contact.phone);
  });

  it("should reject get contact if id contact not found", async () => {
    const contact = await ContactTest.get();
    const response = await supertest(web)
      .get(`/api/contacts/${contact.id + 1}`)
      .set("X-API-TOKEN", "test");

    logger.debug(response.body);
    expect(response.status).toBe(404);
    expect(response.body.errors).toBeDefined();
  });
});

describe("PUT /api/contacts/:contactId", () => {
  beforeEach(async () => {
    await UserTest.create();
    await ContactTest.create();
  });

  afterEach(async () => {
    await ContactTest.deleteAll();
    await UserTest.delete();
  });

  it("should be able update contact", async () => {
    const contact = await ContactTest.get();
    const response = await supertest(web)
      .put(`/api/contacts/${contact.id}`)
      .set("x-API-TOKEN", "test")
      .send({
        first_name: "Yusuf",
        last_name: "Abidin",
        email: "yusuf@example.com",
        phone: "08123456",
      });

    logger.debug(response.body);
    expect(response.status).toBe(200);
    expect(response.body.data.id).toBe(contact.id)
    expect(response.body.data.first_name).toBe("Yusuf")
    expect(response.body.data.last_name).toBe("Abidin")
    expect(response.body.data.email).toBe("yusuf@example.com")
    expect(response.body.data.phone).toBe("08123456")
  });

    it("should reject update contact if request is invalid", async () => {
        const contact = await ContactTest.get();
        const response = await supertest(web)
            .put(`/api/contacts/${contact.id}`)
            .set("x-API-TOKEN", "test")
            .send({
                first_name: "",
                last_name: "",
                email: "yusuf",
                phone: "",
            });

        logger.debug(response.body);
        expect(response.status).toBe(400);
        expect(response.body.errors).toBeDefined()
    });
});

describe('DELETE /api/contacts/:contactId', () => {
    beforeEach(async () => {
        await UserTest.create();
        await ContactTest.create();
    });

    afterEach(async () => {
        await ContactTest.deleteAll();
        await UserTest.delete();
    });

    it("should be able delete contact", async () => {
        const contact = await ContactTest.get();

        const response = await supertest(web).delete(`/api/contacts/${contact.id}`)
            .set("X-API-TOKEN", "test")

        logger.debug(response.body)
        expect(response.status).toBe(200)
        expect(response.body.data).toBe("OK")
    })

    it("should reject delete contact if contact not found", async () => {
        const contact = await ContactTest.get();

        const response = await supertest(web).delete(`/api/contacts/${contact.id + 1}`)
            .set("X-API-TOKEN", "test")

        logger.debug(response.body)
        expect(response.status).toBe(404)
        expect(response.body.errors).toBeDefined()
    })
})

describe('GET /api/contacts', () => {
    beforeEach(async () => {
        await UserTest.create();
        await ContactTest.create();
    });

    afterEach(async () => {
        await ContactTest.deleteAll();
        await UserTest.delete();
    });

    it('should be able to search contact', async () => {
        const response = await supertest(web).get('/api/contacts')
            .set("X-API-TOKEN", "test")

        logger.debug(response.body);
        expect(response.status).toBe(200);
        expect(response.body.data.length).toBe(1);
        expect(response.body.paging.total_page).toBe(1);
        expect(response.body.paging.size).toBe(10);
        expect(response.body.paging.current_page).toBe(1);

    });

    it('should be able to search contact using name', async () => {
        const response = await supertest(web).get('/api/contacts')
            .set("X-API-TOKEN", "test")
            .query({
                name: "es"
            })

        logger.debug(response.body);
        expect(response.status).toBe(200);
        expect(response.body.data.length).toBe(1);
        expect(response.body.paging.total_page).toBe(1);
        expect(response.body.paging.size).toBe(10);
        expect(response.body.paging.current_page).toBe(1);

    });

    it('should be able to search contact using email', async () => {
        const response = await supertest(web).get('/api/contacts')
            .set("X-API-TOKEN", "test")
            .query({
                email: ".com"
            })

        logger.debug(response.body);
        expect(response.status).toBe(200);
        expect(response.body.data.length).toBe(1);
        expect(response.body.paging.total_page).toBe(1);
        expect(response.body.paging.size).toBe(10);
        expect(response.body.paging.current_page).toBe(1);

    });

    it('should be able to search contact using phone', async () => {
        const response = await supertest(web).get('/api/contacts')
            .set("X-API-TOKEN", "test")
            .query({
                phone: "08"
            })

        logger.debug(response.body);
        expect(response.status).toBe(200);
        expect(response.body.data.length).toBe(1);
        expect(response.body.paging.total_page).toBe(1);
        expect(response.body.paging.size).toBe(10);
        expect(response.body.paging.current_page).toBe(1);

    });

    it('should be able to search contact no result', async () => {
        const response = await supertest(web).get('/api/contacts')
            .set("X-API-TOKEN", "test")
            .query({
                name: "salah"
            })

        logger.debug(response.body);
        expect(response.status).toBe(200);
        expect(response.body.data.length).toBe(0);
        expect(response.body.paging.total_page).toBe(0);
        expect(response.body.paging.size).toBe(10);
        expect(response.body.paging.current_page).toBe(1);

    });

    it('should be able to search contact with paging', async () => {
        const response = await supertest(web).get('/api/contacts')
            .set("X-API-TOKEN", "test")
            .query({
                page: 2,
                size: 1
            })

        logger.debug(response.body);
        expect(response.status).toBe(200);
        expect(response.body.data.length).toBe(0);
        expect(response.body.paging.total_page).toBe(1);
        expect(response.body.paging.size).toBe(1);
        expect(response.body.paging.current_page).toBe(2);

    });
});