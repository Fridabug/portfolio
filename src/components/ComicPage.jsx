export function ComicPage({page}) {
    return (
        <div className="img-container">
            <img src={`/../comic/${page}`} />
        </div>
    )
}