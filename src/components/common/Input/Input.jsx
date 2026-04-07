import React from 'react';

export const Input = ({ onChange, onKeyPress }) => {
	const [value, setValue] = React.useState('');

	const onValueChange = (value) => {
		setValue(value);
		onChange(value);
	};

	return (
		<input
			className='bg-transparent border-b border-dashed outline-none p-small2 text-overflow font-semibold selection:bg-text selection:text-bg'
			onChange={({ target }) => onValueChange(target.value)}
			onKeyPress={onKeyPress}
			value={value}
		/>
	);
};
