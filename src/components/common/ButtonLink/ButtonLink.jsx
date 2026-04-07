import React from 'react';
import { useNavigate } from 'react-router-dom';

import { Button } from '@/components';

export const ButtonLink = ({ to, children }) => {
	const navigate = useNavigate();

	return <Button onClick={() => navigate(to)}>{children}</Button>;
};
