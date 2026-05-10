import StarBackground from '../components/StarBackground';
import CinematicScene from '../components/CinematicScene';

export default function Home() {
  return (
    <main style={{ backgroundColor: '#000', minHeight: '100vh', position: 'relative' }}>
      <StarBackground />
      <CinematicScene />
    </main>
  );
}
