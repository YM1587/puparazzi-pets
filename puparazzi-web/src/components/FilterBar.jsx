import './FilterBar.css';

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
                    🔍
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
                        <option value="under-1000">Under $1000</option>
                        <option value="1000-2000">$1000 - $2000</option>
                        <option value="2000+">$2000+</option>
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
