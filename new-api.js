// Loan-api.js
// IKAYI Complete MVP API using Bun + JavaScript 

// bun new-api.js


// IN-MEMORY DATABASE

const db = {
  users: [],
  organizations: [],
  organization_members: [],
  profiles: [],
  offers: [],
  applications: [],
  messages: []
};

const ids = {
  users: 1,
  organizations: 1,
  organization_members: 1,
  profiles: 1,
  offers: 1,
  applications: 1,
  messages: 1
};


// HELPERS

function json(data, status = 200) {
  return new Response(JSON.stringify(data, null, 2), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*"
    }
  });
}

async function body(req) {
  try {
    return await req.json();
  } catch {
    return {};
  }
}

function notFound() {
  return json({ error: "Route not found" }, 404);
}

function createRecord(table, data) {
  const record = {
    id: ids[table]++,
    created_at: new Date().toISOString(),
    ...data
  };
  db[table].push(record);
  return record;
}

function findById(table, id) {
  return db[table].find(item => item.id === Number(id));
}

// ROUTER

async function router(req) {
  const url = new URL(req.url);
  const path = url.pathname;
  const method = req.method;

  // ROOT
  if (path === "/") {
    return json({
      name: "IKAYI API",
      version: "1.0",
      database: "In-Memory",
      status: "running"
    });
  }
 
  //users

  if (path === "/users/register" && method === "POST") {
    const data = await body(req);

    const user = createRecord("users", {
      name: data.name,
      email: data.email,
      phone: data.phone,
      password: data.password,
      role: data.role || "borrower"
    });

    return json({
      message: "User registered",
      user
    });
  }

  if (path === "/users" && method === "GET") {
    return json(db.users);
  }


  // ORGANIZATIONS

  if (path === "/organizations/create" && method === "POST") {
    const data = await body(req);

    const org = createRecord("organizations", {
      name: data.name,
      email: data.email,
      phone: data.phone,
      owner_user_id: data.owner_user_id
    });

    return json({
      message: "Organization created",
      organization: org
    });
  }

  if (path === "/organizations" && method === "GET") {
    return json(db.organizations);
  }

  // ORGANIZATION MEMBERS

  if (path === "/organizations/member/add" && method === "POST") {
    const data = await body(req);

    const member = createRecord("organization_members", {
      organization_id: data.organization_id,
      user_id: data.user_id,
      member_role: data.member_role || "member"
    });

    return json({
      message: "Member added",
      member
    });
  }


  // PROFILES

  if (path === "/profiles/create" && method === "POST") {
    const data = await body(req);

    const profile = createRecord("profiles", {
      user_id: data.user_id,
      address: data.address,
      income: data.income,
      business_type: data.business_type,
      national_id: data.national_id
    });

    return json({
      message: "Profile created",
      profile
    });
  }

  if (path === "/profiles" && method === "GET") {
    return json(db.profiles);
  }


  // OFFERS

  if (path === "/offers/create" && method === "POST") {
    const data = await body(req);

    const offer = createRecord("offers", {
      organization_id: data.organization_id,
      title: data.title,
      description: data.description,
      amount: data.amount,
      interest: data.interest,
      duration_months: data.duration_months,
      rating: data.rating || 5,
      status: "active"
    });

    return json({
      message: "Offer created",
      offer
    });
  }

  if (path === "/offers" && method === "GET") {
    return json(db.offers);
  }

  if (path === "/offers/search" && method === "GET") {
    let result = [...db.offers];

    const maxInterest = url.searchParams.get("interest");
    const minRating = url.searchParams.get("rating");

    if (maxInterest) {
      result = result.filter(o => o.interest <= Number(maxInterest));
    }

    if (minRating) {
      result = result.filter(o => o.rating >= Number(minRating));
    }

    return json(result);
  }


  // APPLICATIONS

  if (path === "/applications/create" && method === "POST") {
    const data = await body(req);

    const app = createRecord("applications", {
      borrower_id: data.borrower_id,
      offer_id: data.offer_id,
      requested_amount: data.requested_amount,
      purpose: data.purpose,
      status: "pending"
    });

    return json({
      message: "Application submitted",
      application: app
    });
  }

  if (path === "/applications" && method === "GET") {
    return json(db.applications);
  }


  // MESSAGES

  if (path === "/messages/send" && method === "POST") {
    const data = await body(req);

    const msg = createRecord("messages", {
      sender_id: data.sender_id,
      receiver_id: data.receiver_id,
      text: data.text
    });

    return json({
      message: "Message sent",
      data: msg
    });
  }

  if (path === "/messages" && method === "GET") {
    return json(db.messages);
  }

 
  // DASHBOARD STATS
 
  if (path === "/stats" && method === "GET") {
    return json({
      users: db.users.length,
      organizations: db.organizations.length,
      offers: db.offers.length,
      applications: db.applications.length,
      messages: db.messages.length,
      profiles: db.profiles.length
    });
  }

  return notFound();
}

// START SERVER
Bun.serve({
  port: 3000,
  fetch: router
});

console.log("IKAYI API running at http://localhost:3000");