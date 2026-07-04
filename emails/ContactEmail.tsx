import { Container, Heading, Text, Link, Section, Hr } from "@react-email/components";

interface EmailTemplateProps {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  isAutoResponse: boolean;
}

export function EmailTemplate({ name, email, phone, service, message, isAutoResponse }: EmailTemplateProps) {
  return (
    <Container style={{ maxWidth: "600px", margin: "0 auto", padding: "20px", fontFamily: "'Times New Roman', Times, Georgia, serif", color: "#1f2937" }}>
      {isAutoResponse ? (
        <>
          <Heading style={{ color: "#1e3a8a", fontWeight: "bold", fontSize: "24px", marginBottom: "16px" }}>
            Thank You, {name}!
          </Heading>
          <Text style={{ fontSize: "16px", marginBottom: "16px" }}>
            We’ve received your inquiry about our {service} services. Our team is reviewing your message and will get back to you within 24 hours.
          </Text>
          <Text style={{ fontSize: "16px", marginBottom: "16px" }}>
            At Eljards, we’re committed to powering your home or business with reliable solar solutions and expert consulting. For urgent questions, call us at{" "}
            <Link href="tel:+2349138688465" style={{ color: "#2563eb", textDecoration: "none" }}>
              +234 913 868 8465
            </Link>.
          </Text>
          <Hr style={{ margin: "20px 0", borderColor: "#e5e7eb" }} />
          <Text style={{ fontSize: "14px" }}>
            Best regards,<br />
            The Eljards Team<br />
            <Link href="https://www.eljardsltdservices.com.ng" style={{ color: "#2563eb", textDecoration: "none" }}>
              www.eljardsltdservices.com.ng
            </Link>
          </Text>
        </>
      ) : (
        <>
          <Heading style={{ color: "#1e3a8a", fontWeight: "bold", fontSize: "24px", marginBottom: "16px" }}>
            New Contact Form Submission
          </Heading>
          <Section style={{ fontSize: "16px", marginBottom: "16px" }}>
            <Text><strong>Name:</strong> {name}</Text>
            <Text><strong>Email:</strong> {email}</Text>
            <Text><strong>Phone:</strong> {phone}</Text>
            <Text><strong>Service:</strong> {service}</Text>
            <Text><strong>Message:</strong> {message}</Text>
          </Section>
          <Hr style={{ margin: "20px 0", borderColor: "#e5e7eb" }} />
          <Text style={{ fontSize: "14px" }}>
            Sent from Eljards Contact Form<br />
            <Link href="https://www.eljardsltdservices.com.ng" style={{ color: "#2563eb", textDecoration: "none" }}>
              www.eljardsltdservices.com.ng
            </Link>
          </Text>
        </>
      )}
    </Container>
  );
}