import React from 'react';

import { Theme } from '@/models';
import { RadioButton } from '@/components';

export const ThemeList = ({ theme, setTheme }) => {
	return (
		<div className='flex flex-col'>
			{Object.values(Theme).map((themeValue) => (
				<RadioButton
					checked={theme === themeValue}
					key={themeValue}
					onClick={() => setTheme(themeValue)}
				>
					{themeValue}
				</RadioButton>
			))}
		</div>
	);
};
