function App() {
	return (
		<>
			<div className="domino">
				<div className="half">
					<span className={"dot tl"}></span>
					<span className={"dot tr"}></span>
					<span className={"dot mc"}></span>
					<span className={"dot bl"}></span>
					<span className={"dot br"}></span>
				</div>

				<div className={"divider"}></div>

				<div className="half">
					<span className={"dot tl"}></span>
					<span className={"dot mc"}></span>
					<span className={"dot br"}></span>
				</div>
			</div>
		</>
	);
}

export default App;
