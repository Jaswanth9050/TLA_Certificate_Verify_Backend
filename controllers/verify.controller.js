// import Certificate from "../models/Certificate.js";
// import Certificate from "@/models/Certificate.js"
import Certificate from "../models/Certificate.model.js"

// Get certificate by certificateId (e.g. CERT-1769099629327)
export const getCertificateById = async (req, res) => {
  try {
    const { id } = req.params;

    const cert = await Certificate.findOne({ certificateId: id });

    if (!cert) {
      return res.status(404).json({
        ok: false,
        message: "Certificate not found",
      });
    }

    return res.status(200).json({
      ok: true,
      certId: cert.certificateId,
      name: cert.studentName,
      company: cert.CompanyName,
      issuedAt: cert.completionDate,
      instructor: cert.instructor,
      course: cert.courseTitle,
      status: cert.status,
      studentId: cert.studentId,
    });
  } catch (err) {
    console.error("Get Certificate Error:", err);
    res.status(500).json({
      ok: false,
      message: "Server error while fetching certificate",
    });
  }
};
