import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box"; // <-- Correct import

export const CircularProgressWithLabel = (props: { value: number }) => {
  return (
    <Box sx={{ position: "relative", display: "inline-flex" }}>
      <CircularProgress
        variant="determinate"
        value={props.value}
        size={60}
        thickness={6}
        sx={{
          color: "#A89483",
          backgroundColor: "gray.700",
          borderRadius: "50%",
        }}
      />
      <Box
        sx={{
          top: 0,
          left: 0,
          bottom: 0,
          right: 0,
          position: "absolute",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <span className="text-xs sm:text-baee text-primaryBrown font-bold">{`${Math.round(
          props.value
        )}%`}</span>
      </Box>
    </Box>
  );
};
export default CircularProgressWithLabel;
