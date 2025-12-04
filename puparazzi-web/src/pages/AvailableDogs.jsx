import SectionHeader from '../components/SectionHeader';
import FilterBar from '../components/FilterBar';
import DogCard from '../components/DogCard';
import { dogs } from '../data/dogsData';
import './AvailableDogs.css';

const AvailableDogs = () => {
    return (
        <div className="page-content container">
            <SectionHeader title="Available Dogs" subtitle="Find your new best friend" centered />

            <FilterBar />

            <div className="dogs-grid">
                {dogs.map(dog => (
                    <DogCard key={dog.id} dog={dog} />
                ))}
            </div>

            <div className="pagination">
                <button className="btn btn-outline disabled">Previous</button>
                <button className="btn btn-primary">1</button>
                <button className="btn btn-outline">2</button>
                <button className="btn btn-outline">3</button>
                <button className="btn btn-outline">Next</button>
            </div>
        </div>
    );
};

export default AvailableDogs;
