import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';

import styles from './ArticleParamsForm.module.scss';
import { FormEvent, useRef, useState } from 'react';
import { ArticleStateType, backgroundColors, contentWidthArr, defaultArticleState, fontColors, fontFamilyOptions, fontSizeOptions, OptionType } from 'src/constants/articleProps';
import { useOutsideClickClose } from 'src/ui/select/hooks/useOutsideClickClose';
import clsx from 'clsx';
import { Text } from 'src/ui/text';
import { Select } from 'src/ui/select';
import { RadioGroup } from 'src/ui/radio-group';

type TArticleParamsForm = {
	articleState: ArticleStateType;
	setArticleState: (state: ArticleStateType) => void;
}


export const ArticleParamsForm = ({
	articleState,
	setArticleState,
}: TArticleParamsForm) => {
	const [selectArticleState, setSelectArticleState] = useState(articleState);
	const [isOpen, setIsOpen] = useState<boolean>(false);
	const sidebarRef = useRef<HTMLDivElement>(null);

	useOutsideClickClose({
		isOpen: isOpen,
		rootRef: sidebarRef,
		onChange: setIsOpen,
	}); // кастомный хук для закрытия сайдбара

	const inputChangeHandler = (
		key: keyof ArticleStateType,
		value: OptionType
	) => {
		setSelectArticleState((prevState) => ({
			...prevState,
			[key]: value,
		}));
	};

	const submitFormHandler = (e: FormEvent) => {
		e.preventDefault();
		setArticleState(selectArticleState);
	};

	const resetFormHandler = () => {
		setArticleState(defaultArticleState);
		setSelectArticleState(defaultArticleState);
	};

	return (
		<div ref={sidebarRef}>
			<ArrowButton
				isOpen={isOpen}
				onClick={() => {
					setIsOpen(!isOpen);
				}}
			/>

			<aside
				className={clsx(styles.container, isOpen && styles.container_open)}>
				<form
					className={styles.form}
					onSubmit={submitFormHandler}
					onReset={resetFormHandler}>
					<Text as={'h1'} size={31} weight={800} uppercase>
						адайте параметры
					</Text>

					<Select
						title='шрифты'
						selected={selectArticleState.fontFamilyOption}
						options={fontFamilyOptions}
						onChange={(value) => {
							inputChangeHandler('fontFamilyOption', value);
						}}
					/>

					<RadioGroup
						name='radio'
						title='размер шрифта'
						selected={selectArticleState.fontSizeOption}
						onChange={(value) => {
							inputChangeHandler('fontSizeOption', value)
						}}
						options={fontSizeOptions}
					/>

					<Select
						title='цвет шрифта'
						selected={selectArticleState.fontColor}
						options={fontColors}
						onChange={(value) => {
							inputChangeHandler('fontColor', value);
						}}
					/>

					<Select
						title='цвет фона'
						selected={selectArticleState.backgroundColor}
						options={backgroundColors}
						onChange={(value) => {
							inputChangeHandler('backgroundColor', value);
						}}
					/>

					<Select
						title='ширина контента'
						selected={selectArticleState.contentWidth}
						options={contentWidthArr}
						onChange={(value) => {
							inputChangeHandler('contentWidth', value);
						}}
					/>

					<div className={styles.bottomContainer}>
						<Button title='Сбросить' htmlType='reset' type='clear' onClick={resetFormHandler}/>
						<Button title='Применить' htmlType='submit' type='apply'/>
					</div>
				</form>
			</aside>
		</div>
	);
};
