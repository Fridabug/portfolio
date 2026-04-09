import { useEffect, useState } from "react";
import { Link, useParams } from 'react-router-dom';
import { ComicPage } from "./ComicPage";

function Comic() {
	const { pageNumber } = useParams();
	const comicPages = ['page_1.jpg', 'page_2.jpg', 'page_3.jpg', 'page_4.jpg'];
	const [currentPageIndex, setCurrentPageIndex] = useState(0);
	const [currentPageNumber, setCurrentPageNumber] = useState(1)
	const [currentPage, setCurrentPage] = useState(comicPages[currentPageIndex]);

	useEffect(() => {
		let index = Number.parseInt(pageNumber) - 1;
		if (index >= 0 && Number.isInteger(index) && comicPages.length > index) {
			setCurrentPageIndex(index);
			setCurrentPage(comicPages[index]);
			setCurrentPageNumber(index + 1)
		} else setCurrentPageIndex(0);
	}, [pageNumber])

	return (
		<div className='comic-container'>
			<div className="arrow-container">
				<Link className='arrow right' to={`/comic/${currentPageNumber - 1}`}>
					{'<'}
				</Link>
			</div>
			<ComicPage page={currentPage} />
			<div className="arrow-container">
				<Link className='arrow left' to={`/comic/${currentPageNumber + 1}`}>
					{'>'}
				</Link>
			</div>
		</div>

	)
}

export default Comic