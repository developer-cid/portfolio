import { Document, Image, Link, Page, StyleSheet, Text, View } from '@react-pdf/renderer';
import { contactLinks, education, experience, profile, skills } from '../data/portfolio';

const styles = StyleSheet.create({
  page: {
    paddingHorizontal: 39,
    paddingVertical: 33,
    fontFamily: 'Helvetica',
    fontSize: 10,
    lineHeight: 1.28,
    color: '#172231',
  },
  header: { paddingBottom: 5 },
  heading: { flexDirection: 'row', justifyContent: 'space-between', columnGap: 12 },
  contact: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 12, marginTop: 5 },
  name: { fontFamily: 'Helvetica-Bold', fontSize: 27, lineHeight: 1.2 },
  title: { fontSize: 12, lineHeight: 1.2, marginBottom: 5 },
  photo: { width: 74, height: 74, borderRadius: 37, objectFit: 'cover' },
  link: { color: '#17466b' },
  sectionTitle: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 12,
    marginTop: 9,
    marginBottom: 5,
    paddingBottom: 3,
    borderBottomWidth: 1,
    borderBottomColor: '#b8c5d2',
  },
  bold: { fontFamily: 'Helvetica-Bold' },
  job: { marginBottom: 6 },
  meta: { color: '#42546a', marginBottom: 3 },
  note: { marginBottom: 2, marginLeft: 8 },
});

function SectionTitle({ children }) {
  return (
    <Text style={styles.sectionTitle} minPresenceAhead={48}>
      {children}
    </Text>
  );
}

export default function ResumeDocument({ photo }) {
  return (
    <Document title={profile.name + ' – Résumé'} author={profile.name} language="en">
      <Page size="A4" style={styles.page}>
        <View style={styles.header} wrap={false}>
          <View style={styles.heading}>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{profile.name}</Text>
              <Text style={styles.title}>{profile.title}</Text>
              <Text>{profile.location}</Text>
            </View>
            {photo && <Image src={photo} style={styles.photo} />}
          </View>
          <View style={styles.contact}>
            {contactLinks.map(({ href, label }) => (
              <Link key={href} src={href} style={styles.link}>
                {label}
              </Link>
            ))}
          </View>
        </View>

        <SectionTitle>Professional Summary</SectionTitle>
        <Text>{profile.summary}</Text>

        <SectionTitle>Technical Skills</SectionTitle>
        {skills.map(({ title, items }) => (
          <Text key={title}>
            <Text style={styles.bold}>{title}: </Text>
            {items.join(', ')}
          </Text>
        ))}

        <SectionTitle>Work Experience</SectionTitle>
        {experience.map(({ company, role, period, notes, technologies }) => (
          <View key={company} style={styles.job}>
            <View wrap={false} minPresenceAhead={30}>
              <Text style={styles.bold}>{role}</Text>
              <Text style={styles.meta}>
                {company} | {period}
              </Text>
            </View>
            {notes.map((note) => (
              <Text key={note} style={styles.note}>
                • {note}
              </Text>
            ))}
            {technologies?.length > 0 && <Text>Technologies: {technologies.join(', ')}</Text>}
          </View>
        ))}

        <SectionTitle>Education</SectionTitle>
        <View wrap={false}>
          <Text style={styles.bold}>{education.degree}</Text>
          <Text>
            {education.school} | {education.period}
          </Text>
        </View>
      </Page>
    </Document>
  );
}
