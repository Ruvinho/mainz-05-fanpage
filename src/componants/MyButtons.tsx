export default function MyButton(probs:{href:string; label:string}) {

    return (
        <a
            href={probs.href}
            target="_red"
            rel="noopener noreferrer"
        >
            <button className="my-button">
                {probs.label}
            </button>
        </a>
    );
}


