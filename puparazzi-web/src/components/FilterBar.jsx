import './FilterBar.css';
import AnimatedIcon from './AnimatedIcon';

const FilterBar = ({ filters, onFilterChange }) => {
    return (
        <div className="filter-bar">
            <div className="search-container">
                <input
                    type="text"
                    placeholder="Search by breed..."
                    className="search-input"
                    value={filters.search}
                    onChange={(e) => onFilterChange('search', e.target.value)}
                />
                <button className="search-btn">
                    <AnimatedIcon icon="msoeawqm" size={20} trigger="hover" />
                </button>
            </div>

            <div className="filters-container">
                <div className="filter-group">
                    <label>Age</label>
                    <select
                        value={filters.age}
                        onChange={(e) => onFilterChange('age', e.target.value)}
                    >
                        <option value="all">Any Age</option>
                        <option value="puppy">Puppy (&lt; 1 year)</option>
                        <option value="adult">Adult (1+ year)</option>
                    </select>
                </div>
                <div className="filter-group">
                    <label>Price</label>
                    <select
                        value={filters.price}
                        onChange={(e) => onFilterChange('price', e.target.value)}
                    >
                        <option value="all">Any Price</option>
                        <option value="under-15000">Under Ksh 15,000</option>
                        <option value="15000-20000">Ksh 15,000 - 20,000</option>
                        <option value="20000+">Ksh 20,000+</option>
                    </select>
                </div>
                <div className="filter-group">
                    <label>Gender</label>
                    <select
                        value={filters.gender}
                        onChange={(e) => onFilterChange('gender', e.target.value)}
                    >
                        <option value="all">Any Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                    </select>
                </div>
            </div>
        </div>
    );
};

export default FilterBar;
