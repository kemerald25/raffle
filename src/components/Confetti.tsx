// A component to render confetti pieces using CSS animations.
// This avoids adding external libraries for a simple visual effect.
const Confetti = () => {
    return (
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden z-50" aria-hidden="true">
            {[...Array(150)].map((_, i) => {
                const style = {
                    left: `${Math.random() * 100}%`,
                    animationDuration: `${Math.random() * 3 + 4}s`,
                    animationDelay: `${Math.random() * 2}s`,
                    backgroundColor: ['#3F51B5', '#9C27B0', '#FFFFFF'][Math.floor(Math.random() * 3)],
                    transform: `rotate(${Math.random() * 360}deg)`
                };
                return <div key={i} className="confetti-piece" style={style}></div>;
            })}
        </div>
    );
};

export default Confetti;
