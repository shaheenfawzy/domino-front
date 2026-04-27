type TileValue = 0 | 1 | 2 | 3 | 4 | 5 | 6;

interface TileProps {
	top: TileValue;
	bottom: TileValue;
}

function getDotPositions(value: TileValue) {
	switch (value) {
		case 0:
			// No dots for 0
			break;
		case 1:
			return ["mc"];
		case 2:
			return ["tl", "br"];
		case 3:
			return ["tl", "mc", "br"];
		case 4:
			return ["tl", "tr", "bl", "br"];
		case 5:
			return ["tl", "tr", "mc", "bl", "br"];
		case 6:
			return ["tl", "tr", "ml", "mr", "bl", "br"];
	}
}

const Tile = ({ top, bottom }: TileProps) => {
	return (
		<div className="domino">
			<div className="half">
				{getDotPositions(top)?.map((pos) => (
					<span key={pos} className={`dot ${pos}`}></span>
				))}
			</div>

			<div className={"divider"}></div>

			<div className="half">
				{getDotPositions(bottom)?.map((pos) => (
					<span key={pos} className={`dot ${pos}`}></span>
				))}
			</div>
		</div>
	);
};

export default Tile;
