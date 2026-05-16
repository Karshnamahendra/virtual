import { FixedSizeGrid as Grid } from "react-window";
import { faker } from "@faker-js/faker";
import { useMemo } from "react";

type Movie = {
  id: number;
  title: string;
  genre: string;
  image: string;
  year: number;
  rating: string;
};

type CellProps = {
  columnIndex: number;
  rowIndex: number;
  style: React.CSSProperties;
};

function App() {
  const movies: Movie[] = useMemo(
    () =>
      Array.from({ length: 10000 }, (_, index) => ({
        id: index,
        title: faker.music.songName(),
        genre: faker.music.genre(),
        image: `https://picsum.photos/300/400?random=${index}`,
        year: faker.date.past().getFullYear(),
        rating: (Math.random() * 5 + 5).toFixed(1),
      })),
    []
  );

  const COLUMN_COUNT = 4;
  const ROW_COUNT = Math.ceil(movies.length / COLUMN_COUNT);

  const Cell = ({ columnIndex, rowIndex, style }: CellProps) => {
    const index = rowIndex * COLUMN_COUNT + columnIndex;

    if (index >= movies.length) return null;

    const movie = movies[index];

    return (
      <div
        style={{
          ...style,
          padding: "14px",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            background: "#18181b",
            borderRadius: "20px",
            overflow: "hidden",
            height: "100%",
            color: "white",
            boxShadow: "0 10px 25px rgba(0,0,0,0.4)",
          }}
        >
          {/* IMAGE */}
          <div
            style={{
              height: "260px",
              overflow: "hidden",
            }}
          >
            <img
              src={movie.image}
              alt={movie.title}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          </div>

          {/* CONTENT */}
          <div
            style={{
              padding: "16px",
            }}
          >
            <h2
              style={{
                margin: "0 0 8px",
                fontSize: "20px",
              }}
            >
              {movie.title}
            </h2>

            <p
              style={{
                margin: "0 0 10px",
                color: "#a1a1aa",
                fontSize: "14px",
              }}
            >
              {movie.genre}
            </p>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span
                style={{
                  background: "#27272a",
                  padding: "6px 10px",
                  borderRadius: "999px",
                  fontSize: "13px",
                }}
              >
                ⭐ {movie.rating}
              </span>

              <span
                style={{
                  color: "#d4d4d8",
                  fontSize: "14px",
                }}
              >
                {movie.year}
              </span>
            </div>

            <button
              style={{
                marginTop: "16px",
                width: "100%",
                background: "linear-gradient(to right, #ef4444, #dc2626)",
                color: "white",
                border: "none",
                padding: "12px",
                borderRadius: "12px",
                cursor: "pointer",
                fontWeight: "bold",
                fontSize: "15px",
              }}
            >
              ▶ Watch Now
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#09090b",
        padding: "30px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* HEADER */}
      <div
        style={{
          marginBottom: "30px",
        }}
      >
        <h1
          style={{
            color: "white",
            fontSize: "48px",
            marginBottom: "10px",
          }}
        >
          CineVerse
        </h1>

        <p
          style={{
            color: "#a1a1aa",
            fontSize: "18px",
          }}
        >
          Virtualized Movie Streaming Platform
        </p>
      </div>

      {/* VIRTUALIZED GRID */}
      <Grid
        columnCount={COLUMN_COUNT}
        columnWidth={320}
        height={750}
        rowCount={ROW_COUNT}
        rowHeight={500}
        width={1400}
      >
        {Cell}
      </Grid>
    </div>
  );
}

export default App;