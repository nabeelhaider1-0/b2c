import PropTypes from "prop-types";
import { useState } from "react";
import styled from "styled-components";

const TimeRangeSlider = ({ minTime, maxTime, onChange }) => {
  const [startTime, setStartTime] = useState(minTime);
  const [endTime, setEndTime] = useState(maxTime);

  const handleStartTimeChange = (event) => {
    const newStartTime = event.target.value;
    setStartTime(newStartTime);
    onChange([newStartTime, endTime]);
  };

  const handleEndTimeChange = (event) => {
    const newEndTime = event.target.value;
    setEndTime(newEndTime);
    onChange([startTime, newEndTime]);
  };

  return (
    <Wrapper>
      <Label>Start Time:</Label>
      <Input
        type="time"
        value={startTime}
        min={minTime}
        max={endTime}
        onChange={handleStartTimeChange}
      />
      <Label>End Time:</Label>
      <Input
        type="time"
        value={endTime}
        min={startTime}
        max={maxTime}
        onChange={handleEndTimeChange}
      />
    </Wrapper>
  );
};

TimeRangeSlider.propTypes = {
  minTime: PropTypes.string.isRequired,
  maxTime: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
};

const Wrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const Label = styled.label`
  font-weight: bold;
`;

const Input = styled.input`
  padding: 0.5rem;
  border: 1px solid #ccc;
  border-radius: 4px;
`;

export default TimeRangeSlider;
