import { useState, useMemo } from 'react';
import { useDogs } from '../context/DogContext'; // Import context
import SectionHeader from '../components/SectionHeader';
import FilterBar from '../components/FilterBar';
import DogCard from '../components/DogCard';
import './AvailableDogs.css';

const AvailableDogs = () => {
    const { dogs } = useDogs(); // Get dogs from context
    const [filters, setFilters] = useState({
        search: '',
        age: 'all',
        price: 'all',
        gender: 'all'
    });

    const handleFilterChange = (key, value) => {
        setFilters(prev => ({ ...prev, [key]: value }));
    };

    const filteredDogs = useMemo(() => {
        return dogs.filter(dog => {
            // Search (Breed or Name)
            if (filters.search) {
                const query = filters.search.toLowerCase();
                if (!dog.breed.toLowerCase().includes(query) && !dog.name.toLowerCase().includes(query)) {
                    return false;
                }
            }

            // Gender
            if (filters.gender !== 'all' && dog.gender !== filters.gender) {
                return false;
            }

            // Price
            if (filters.price !== 'all') {
                const price = dog.price;
                if (filters.price === 'under-15000' && price >= 15000) return false;
                if (filters.price === '15000-20000' && (price < 15000 || price > 20000)) return false;
                if (filters.price === '20000+' && price <= 20000) return false;
            }

            // Age (Simple logic parsing string "3 months")
            // Assuming data is like "X months" or "X years".
            if (filters.age !== 'all') {
                const ageStr = dog.age.toLowerCase();
                const isPuppy = ageStr.includes('month') || (ageStr.includes('year') && parseInt(ageStr) < 1); // Rough logic
                if (filters.age === 'puppy' && !isPuppy) return false;
                if (filters.age === 'adult' && isPuppy) return false;
            }

            return true;
        });
    }, [dogs, filters]);

    // Pagination logic (Optional: simplified to show all for now or keep buttons dumb)

    return (
        <div className="page-content container">
            <SectionHeader title="Available Dogs" subtitle="Find your new best friend" centered />

            <FilterBar filters={filters} onFilterChange={handleFilterChange} />

            {filteredDogs.length > 0 ? (
                <div className="dogs-grid">
                    {filteredDogs.map(dog => (
                        <DogCard key={dog.id} dog={dog} />
                    ))}
                </div>
            ) : (
                <div className="no-results">
                    <p>No dogs found matching your criteria.</p>
                </div>
            )}

            <div className="pagination">
                {/* Pagination is visual only for now as we filter client side small list */}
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
