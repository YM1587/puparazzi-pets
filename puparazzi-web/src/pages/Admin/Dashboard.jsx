import { Link } from 'react-router-dom';
import { useDogs } from '../../context/DogContext';
import AnimatedIcon from '../../components/AnimatedIcon';
import './Admin.css';

const Dashboard = () => {
    const { dogs, deleteDog } = useDogs();

    return (
        <div className="dashboard-container">
            <div className="dashboard-header">
                <h3>Dog Management</h3>
                <Link to="/admin/add" className="btn btn-primary">Add New Dog</Link>
            </div>

            <div className="dogs-table-container">
                <table className="dogs-table">
                    <thead>
                        <tr>
                            <th>Image</th>
                            <th>Name</th>
                            <th>Breed</th>
                            <th>Price (Ksh)</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {dogs.map(dog => (
                            <tr key={dog.id}>
                                <td>
                                    <img src={dog.image} alt={dog.name} className="table-img" />
                                </td>
                                <td>{dog.name}</td>
                                <td>{dog.breed}</td>
                                <td>Ksh {dog.price.toLocaleString()}</td>
                                <td>
                                    <div className="action-buttons">
                                        <Link to={`/admin/edit/${dog.id}`} className="btn btn-sm btn-outline flex-center">
                                            <AnimatedIcon icon="wloilxuq" size={18} trigger="hover" /> Edit
                                        </Link>
                                        <button
                                            onClick={() => {
                                                if (window.confirm('Are you sure you want to delete this dog?')) {
                                                    deleteDog(dog.id);
                                                }
                                            }}
                                            className="btn btn-sm btn-danger flex-center"
                                        >
                                            <AnimatedIcon icon="gsqxdxog" size={18} trigger="hover" /> Delete
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Dashboard;
