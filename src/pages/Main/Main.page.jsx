import React from 'react';

import { MENU } from '@/constants';

import { ButtonLink } from '@/components';

export const MainPage = () => {
	return (
		<div
			className='flex flex-col w-screen h-screen justify-center items-center text-5xl gap-8 text-left'
			data-testid='main-page'
		>
			{MENU.map((el) => {
				return (
					<ButtonLink to={el.link} key={el.id}>
						{el.title}
					</ButtonLink>
				);
			})}
		</div>
	);
};
