export default function MyButtonsIMG(probs:{href:string; label:string; imgSrc: string}) {
    console.log(probs);
    return (
        <a
            href={probs.href}
            target="_blank"
            rel="noopener noreferrer"
        >
            <img
                src={probs.imgSrc}
                alt="Mainz 05"
                style={{ width: '100px', cursor: 'pointer' }}
                onClick={() => window.open(probs.href, '_blank')}
            />
        </a>
    );
}
