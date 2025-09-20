const Mailjet = require("node-mailjet");

const mailjet = Mailjet.apiConnect(
  process.env.MAILJET_API_KEY,
  process.env.MAILJET_SECRET_KEY
);

/**
 * Send user details to admin email
 * @param {Object} user - User object { firstName, lastName, email, number, company, address }
 */
const sendUserEmail = async (user) => {
  try {
    const request = await mailjet.post("send", { version: "v3.1" }).request({
      Messages: [
        {
          From: {
            Email: process.env.EMAIL, // sender
            Name: "New User Registration",
          },
          To: [
            {
              Email: process.env.EMAIL, // 🔹 always to you
              Name: "Admin",
            },
          ],
          Subject: "📩 New User Submitted Details",
          TextPart: `New user details received`,
          HTMLPart: `
              <h2>New User Submitted Details</h2>
              <p><strong>First Name:</strong> ${user.firstName}</p>
              <p><strong>Last Name:</strong> ${user.lastName}</p>
              <p><strong>Email:</strong> ${user.email}</p>
              <p><strong>Phone:</strong> ${user.number}</p>
              <p><strong>Company:</strong> ${user.company || "N/A"}</p>
              <p><strong>Address:</strong> ${user.address || "N/A"}</p>
            `,
        },
      ],
    });

    console.log("✅ Email sent to admin:", request.body);
  } catch (err) {
    console.error("❌ Error sending email:", err.message || err);
  }
};

module.exports = sendUserEmail;
