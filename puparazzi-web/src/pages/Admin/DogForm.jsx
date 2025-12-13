import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useDogs } from '../../context/DogContext';
import './Admin.css';

const DogForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { dogs, addDog, updateDog } = useDogs();

    const [formData, setFormData] = useState({
        name: '',
        breed: '',
        price: '',
        age: '',
        gender: 'Male',
        image: '',
        description: '',
        location: '',
        seller: '',
        health: '',
        temperament: ''
    });

    useEffect(() => {
        if (id) {
            const dogToEdit = dogs.find(d => d.id === parseInt(id));
            if (dogToEdit) {
                setFormData(dogToEdit);
            }
        }
    }, [id, dogs]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const dogData = {
            ...formData,
            price: Number(formData.price) // Ensure price is a number
        };

        if (id) {
            updateDog(dogData);
        } else {
            addDog(dogData);
        }
        navigate('/admin');
    };

    return (
        <div className="form-container">
            <div className="form-card">
                <h3>{id ? 'Edit Dog' : 'Add New Dog'}</h3>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Name</label>
                        <input type="text" name="name" value={formData.name} onChange={handleChange} required />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Breed</label>
                            <input type="text" name="breed" value={formData.breed} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label>Price (Ksh)</label>
                            <input type="number" name="price" value={formData.price} onChange={handleChange} required />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Age</label>
                            <input type="text" name="age" value={formData.age} onChange={handleChange} placeholder="e.g. 3 months" required />
                        </div>
                        <div className="form-group">
                            <label>Gender</label>
                            <select name="gender" value={formData.gender} onChange={handleChange}>
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                            </select>
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Dog Image</label>
                        <div
                            className="image-upload-container"
                            onDragOver={(e) => {
                                e.preventDefault();
                                e.currentTarget.classList.add('dragging');
                            }}
                            onDragLeave={(e) => {
                                e.preventDefault();
                                e.currentTarget.classList.remove('dragging');
                            }}
                            onDrop={(e) => {
                                e.preventDefault();
                                e.currentTarget.classList.remove('dragging');
                                const file = e.dataTransfer.files[0];
                                if (file && file.type.startsWith('image/')) {
                                    const reader = new FileReader();
                                    reader.onloadend = () => {
                                        setFormData(prev => ({ ...prev, image: reader.result }));
                                    };
                                    reader.readAsDataURL(file);
                                }
                            }}
                            onClick={() => document.getElementById('fileInput').click()}
                        >
                            <input
                                type="file"
                                id="fileInput"
                                accept="image/*"
                                style={{ display: 'none' }}
                                onChange={(e) => {
                                    const file = e.target.files[0];
                                    if (file) {
                                        const reader = new FileReader();
                                        reader.onloadend = () => {
                                            setFormData(prev => ({ ...prev, image: reader.result }));
                                        };
                                        reader.readAsDataURL(file);
                                    }
                                }}
                            />

                            {formData.image ? (
                                <>
                                    <img src={formData.image} alt="Preview" className="image-preview" />
                                    <p className="upload-text">Click or Drop to replace image</p>
                                </>
                            ) : (
                                <>
                                    <span style={{ fontSize: '2rem' }}>🖼️</span>
                                    <p className="upload-text">Drag & Drop image here or Click to Browse</p>
                                </>
                            )}
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Description</label>
                        <textarea name="description" value={formData.description} onChange={handleChange} rows="3" required></textarea>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Location</label>
                            <input type="text" name="location" value={formData.location} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label>Seller</label>
                            <input type="text" name="seller" value={formData.seller} onChange={handleChange} required />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Health Info</label>
                            <input type="text" name="health" value={formData.health} onChange={handleChange} placeholder="Vaccinated..." />
                        </div>
                        <div className="form-group">
                            <label>Temperament</label>
                            <input type="text" name="temperament" value={formData.temperament} onChange={handleChange} placeholder="Friendly..." />
                        </div>
                    </div>

                    <div className="form-actions">
                        <button type="button" onClick={() => navigate('/admin')} className="btn btn-outline">Cancel</button>
                        <button type="submit" className="btn btn-primary">{id ? 'Update Dog' : 'Add Dog'}</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default DogForm;
