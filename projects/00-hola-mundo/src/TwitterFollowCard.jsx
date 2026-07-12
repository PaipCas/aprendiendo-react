import { useState } from 'react';

export const TwitterFollowCard = ({ userName, children, initialIsFollowing }) => {
	const [isFollowing, setIsFollowing] = useState(initialIsFollowing);

	const text = isFollowing ? 'Siguiendo' : 'Seguir';
	const buttonClassName = isFollowing ? 'isFollowing' : '';

	const handleClick = () => setIsFollowing(!isFollowing);

	return (
		<article className='tw-followCard'>
			<header>
				<img src={`https://unavatar.io/github/${userName}`} alt='Avatar' />

				<div>
					<strong>{children}</strong>
					<span>@{userName}</span>
				</div>
			</header>

			<aside>
				<button className={buttonClassName} onClick={handleClick}>
					<span className="text">{text}</span>
					<span className='stopFollow'>Dejar de seguir</span>
				</button>
			</aside>
		</article>
	);
};
