import Tile from "./components/Tile.tsx";

const dominoSet = [
	{ top: 0, bottom: 0 },
	{ top: 0, bottom: 1 },
	{ top: 0, bottom: 2 },
	{ top: 0, bottom: 3 },
	{ top: 0, bottom: 4 },
	{ top: 0, bottom: 5 },
	{ top: 0, bottom: 6 },
	{ top: 1, bottom: 1 },
	{ top: 1, bottom: 2 },
	{ top: 1, bottom: 3 },
	{ top: 1, bottom: 4 },
	{ top: 1, bottom: 5 },
	{ top: 1, bottom: 6 },
	{ top: 2, bottom: 2 },
	{ top: 2, bottom: 3 },
	{ top: 2, bottom: 4 },
	{ top: 2, bottom: 5 },
	{ top: 2, bottom: 6 },
	{ top: 3, bottom: 3 },
	{ top: 3, bottom: 4 },
	{ top: 3, bottom: 5 },
	{ top: 3, bottom: 6 },
	{ top: 4, bottom: 4 },
	{ top: 4, bottom: 5 },
	{ top: 4, bottom: 6 },
	{ top: 5, bottom: 5 },
	{ top: 5, bottom: 6 },
	{ top: 6, bottom: 6 },
];

function App() {
	return (
		<div className="app">
			{dominoSet.map((tile, index) => (
				<Tile key={index} top={tile.top} bottom={tile.bottom}  />
			))}
		</div>
	);
}

export default App;
