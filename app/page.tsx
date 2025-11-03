import Layout from '../components/Layout';
import Header from '../components/Header';
import Profile from '../components/Profile';
import Skills from '../components/Skills';

export default function Home() {
  const profileData = {
    name: "Mecky Alvin Tanuwidjaya",
    title: "Full Stack Developer & UI/UX Designer",
    description: "Passionate developer with expertise in modern web technologies. I specialize in creating responsive, user-friendly applications that solve real-world problems. With over 3 years of experience in React, Next.js, and Node.js, I'm always eager to learn new technologies and take on challenging projects that push the boundaries of what's possible on the web.",
    imageUrl: "/profile-placeholder.jpg"
  };

  return (
    <Layout>
      <Header />
      <Profile {...profileData} />
      <Skills />
    </Layout>
  );
}