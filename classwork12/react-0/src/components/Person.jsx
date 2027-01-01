
import BhargaviImg from '../assets/bhargavi.jpeg';

export default function Person() {
    const name = "Bhargavi Ambi";
    const age = 20;
    const addr = "Sangli";

    return (
        <div>
            <img src={BhargaviImg} width={120} alt="Bhargavi" />
            <h4>{name.toUpperCase()}</h4>
            Age: {age + 1}<br />
            Address: {addr}
            <hr />
        </div>
    );
}
