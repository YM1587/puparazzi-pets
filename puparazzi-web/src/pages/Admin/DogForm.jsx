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
        gallery: [],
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
                        <label>Dog Images (First image will be the main cover)</label>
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
                                const files = Array.from(e.dataTransfer.files).filter(file => file.type.startsWith('image/'));

                                files.forEach(file => {
                                    const reader = new FileReader();
                                    reader.onloadend = () => {
                                        setFormData(prev => {
                                            const newGallery = [...(prev.gallery || []), reader.result];
                                            return {
                                                ...prev,
                                                gallery: newGallery,
                                                image: prev.image || reader.result // Set main image if empty
                                            };
                                        });
                                    };
                                    reader.readAsDataURL(file);
                                });
                            }}
                            onClick={() => document.getElementById('fileInput').click()}
                        >
                            <input
                                type="file"
                                id="fileInput"
                                accept="image/*"
                                multiple
                                style={{ display: 'none' }}
                                onChange={(e) => {
                                    const files = Array.from(e.target.files);
                                    files.forEach(file => {
                                        const reader = new FileReader();
                                        reader.onloadend = () => {
                                            setFormData(prev => {
                                                const newGallery = [...(prev.gallery || []), reader.result];
                                                return {
                                                    ...prev,
                                                    gallery: newGallery,
                                                    image: prev.image || reader.result
                                                };
                                            });
                                        };
                                        reader.readAsDataURL(file);
                                    });
                                }}
                            />

                            {(!formData.gallery || formData.gallery.length === 0) && (
                                <>
                                    <span style={{ fontSize: '2rem' }}>🖼️</span>
                                    <p className="upload-text">Drag & Drop images here or Click to Browse</p>
                                </>
                            )}

                            {formData.gallery && formData.gallery.length > 0 && (
                                <div className="image-grid-preview" style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '10px' }}>
                                    {formData.gallery.map((img, idx) => (
                                        <div key={idx} style={{ position: 'relative', width: '80px', height: '80px' }}>
                                            <img src={img} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '5px', border: formData.image === img ? '2px solid #D4AF37' : 'none' }}
                                                onClick={(e) => { e.stopPropagation(); setFormData(prev => ({ ...prev, image: img })); }}
                                            />
                                            <button
                                                type="button"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    setFormData(prev => {
                                                        const newGallery = prev.gallery.filter((_, i) => i !== idx);
                                                        return {
                                                            ...prev,
                                                            gallery: newGallery,
                                                            image: prev.image === img ? (newGallery[0] || '') : prev.image
                                                        };
                                                    });
                                                }}
                                                style={{ position: 'absolute', top: '-5px', right: '-5px', background: 'red', color: 'white', borderRadius: '50%', width: '20px', height: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px' }}
                                            >X</button>
                                        </div>
                                    ))}
                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '80px', height: '80px', border: '1px dashed #ccc', borderRadius: '5px' }}>
                                        <span style={{ fontSize: '20px' }}>+</span>
                                    </div>
                                </div>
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
