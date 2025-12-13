import Hero from '../components/Hero';
import SectionHeader from '../components/SectionHeader';
import DogCard from '../components/DogCard';
import TrustBadge from '../components/TrustBadge';
import { useDogs } from '../context/DogContext'; // Import context
import { breeds } from '../data/dogsData'; // Keep breeds static for now
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
    const { dogs } = useDogs(); // Get dynamic dogs
    const featuredDogs = dogs.slice(0, 4);

    return (
        <div className="home-page">
            <Hero />

            <section className="section container">
                <SectionHeader title="Featured Breeds" subtitle="Find the perfect breed for your lifestyle" centered />
                <div className="breeds-grid">
                    {breeds.map((breed, index) => (
                        <Link to={`/dogs?breed=${breed.name}`} key={index} className="breed-card">
                            <img src={breed.image} alt={breed.name} />
                            <div className="breed-overlay">
                                <h3>{breed.name}</h3>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            <section className="section bg-light">
                <div className="container">
                    <SectionHeader title="Top Puppies This Week" subtitle="New arrivals looking for a home" />
                    <div className="dogs-grid">
                        {featuredDogs.map(dog => (
                            <DogCard key={dog.id} dog={dog} />
                        ))}
                    </div>
                    <div className="center-btn">
                        <Link to="/dogs" className="btn btn-outline">View All Puppies</Link>
                    </div>
                </div>
            </section>

            <section className="section container">
                <SectionHeader title="Why Choose Us" subtitle="We are committed to ethical breeding and healthy pets" centered />
                <div className="trust-grid">
                    <TrustBadge
                        icon="fyutcuil"
                        title="Vaccinated"
                        description="All puppies come with up-to-date vaccinations."
                    />
                    <TrustBadge
                        icon="hjeefwhm"
                        title="Trusted Breeders"
                        description="We partner with verified and ethical breeders."
                    />
                    <TrustBadge
                        icon="kthelypq"
                        title="Vet Checked"
                        description="Comprehensive health checks before delivery."
                    />
                    <TrustBadge
                        icon="oaflahpk"
                        title="Nationwide Delivery"
                        description="Safe and comfortable transport to your doorstep."
                    />
                </div>
            </section>
        </div>
    );
};

export default Home;
