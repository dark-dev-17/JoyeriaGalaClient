import { useEffect, useState } from "react"
import { FiPlus, FiMinus } from "react-icons/fi";

interface CountInputProps {
    value: number,
    onIncrement: (value: number) => void,
    onDecrement: (value: number) => void
}



const CountInput: React.FC<CountInputProps> = ({ value, onIncrement, onDecrement }) => {

    const [quantity, setQuantity] = useState<number>(value);

    const handleOnIncrement = () => {
        setQuantity(quantity + 1)
        onIncrement(quantity)
    }

    const handleOnDecrement = () => {
        setQuantity(quantity - 1)
        onDecrement(quantity)
    }

    useEffect(() => {

    }, [value])

    return (
        <div className="count-input rounded-2">
            <button
                type="button"
                className="btn btn-icon btn-sm"
                aria-label="Decrement quantity"
                data-decrement="true"
                disabled={quantity <=0}
                onClick={() => handleOnDecrement()}
            >
                <FiMinus />
            </button>
            <input 
            className="form-control form-control-sm" 
            min="1" 
            max="Infinity" 
            type="number" disabled value={value} />
            <button
                type="button"
                className="btn btn-icon btn-sm "
                aria-label="Increment quantity"
                data-increment="true"
                onClick={() => handleOnIncrement() }
            >
                <FiPlus />
            </button>
        </div>
    )
}


export default CountInput;