import { createContext, useContext, useState, useEffect } from "react";
import { dogs as initialDogs } from "../data/dogsData";

const DogContext = createContext();

export const useDogs = () => useContext(DogContext);

export const DogProvider = ({ children }) => {
    const [dogs, setDogs] = useState(() => {
        const savedDogs = localStorage.getItem("puparazzi_dogs");
        return savedDogs ? JSON.parse(savedDogs) : initialDogs;
    });

    useEffect(() => {
        localStorage.setItem("puparazzi_dogs", JSON.stringify(dogs));
    }, [dogs]);

    const addDog = (newDog) => {
        setDogs((prev) => [...prev, { ...newDog, id: Date.now() }]);
    };

    const updateDog = (updatedDog) => {
        setDogs((prev) =>
            prev.map((dog) => (dog.id === updatedDog.id ? updatedDog : dog))
        );
    };

    const deleteDog = (id) => {
        setDogs((prev) => prev.filter((dog) => dog.id !== id));
    };

    return (
        <DogContext.Provider value={{ dogs, addDog, updateDog, deleteDog }}>
            {children}
        </DogContext.Provider>
    );
};
