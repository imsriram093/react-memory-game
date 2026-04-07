import React from 'react';

export const BackButton = ({ onClick }) => {
	return (
		<div
			className='back-icon'
			role='button'
			data-testid='back-button'
			onClick={onClick}
		></div>
	);
};
