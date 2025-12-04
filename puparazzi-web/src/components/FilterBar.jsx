import './FilterBar.css';

const FilterBar = () => {
    return (
        <div className="filter-bar">
            <div className="search-container">
                <input
                    type="text"
                    placeholder="Search by breed..."
                    className="search-input"
                />
                <button className="search-btn">
                    🔍
                </button>
            </div>

            <div className="filters-container">
                <div className="filter-group disabled">
                    <label>Age</label>
                    <select disabled>
                        <option>Any Age</option>
                        <option>Puppy</option>
                        <option>Adult</option>
                    </select>
                </div>
                <div className="filter-group disabled">
                    <label>Price</label>
                    <select disabled>
                        <option>Any Price</option>
                        <option>Under $1000</option>
                        <option>$1000 - $2000</option>
                        <option>$2000+</option>
                    </select>
                </div>
                <div className="filter-group disabled">
                    <label>Gender</label>
                    <select disabled>
                        <option>Any Gender</option>
                        <option>Male</option>
                        <option>Female</option>
                    </select>
                </div>
            </div>
            <p className="filter-note">* Advanced filters coming soon</p>
        </div>
    );
};

export default FilterBar;
