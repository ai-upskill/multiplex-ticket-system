'use client';

import { useState } from "react";

export function Hall() {

    const [selectedSeats, setSelectedSeats] = useState<Array<string>>([]);

    const seats = [
        {
            row: "A",
            type: "premium",
            seatMap: [
                {
                    seatNumber: 1,
                    allocated: false
                },
                {
                    seatNumber: 2,
                    allocated: false
                },
                {
                    seatNumber: 3,
                    allocated: false
                },
                {
                    seatNumber: 4,
                    allocated: false
                },
                {
                    seatNumber: 5,
                    allocated: false
                },
                {
                    seatNumber: 6,
                    allocated: false
                },
                {
                    seatNumber: 7,
                    allocated: false
                },
                {
                    seatNumber: 8,
                    allocated: false
                },
                {
                    seatNumber: 9,
                    allocated: false
                },
                {
                    seatNumber: 10,
                    allocated: false
                }
            ],

        },
        {
            row: "B",
            type: "premium",
            seatMap: [
                {
                    seatNumber: 1,
                    allocated: false
                },
                {
                    seatNumber: 2,
                    allocated: false
                },
                {
                    seatNumber: 3,
                    allocated: false
                },
                {
                    seatNumber: 4,
                    allocated: false
                },
                {
                    seatNumber: 5,
                    allocated: false
                },
                {
                    seatNumber: 6,
                    allocated: false
                },
                {
                    seatNumber: 7,
                    allocated: false
                },
                {
                    seatNumber: 8,
                    allocated: false
                },
                {
                    seatNumber: 9,
                    allocated: false
                },
                {
                    seatNumber: 10,
                    allocated: false
                }
            ],

        },
        {
            row: "C",
            type: "premium",
            seatMap: [
                {
                    seatNumber: 1,
                    allocated: false
                },
                {
                    seatNumber: 2,
                    allocated: false
                },
                {
                    seatNumber: 3,
                    allocated: false
                },
                {
                    seatNumber: 4,
                    allocated: false
                },
                {
                    seatNumber: 5,
                    allocated: false
                },
                {
                    seatNumber: 6,
                    allocated: false
                },
                {
                    seatNumber: 7,
                    allocated: false
                },
                {
                    seatNumber: 8,
                    allocated: false
                },
                {
                    seatNumber: 9,
                    allocated: false
                },
                {
                    seatNumber: 10,
                    allocated: false
                }
            ],

        },
        {
            row: "D",
            type: "mid",
            seatMap: [
                {
                    seatNumber: 1,
                    allocated: false
                },
                {
                    seatNumber: 2,
                    allocated: false
                },
                {
                    seatNumber: 3,
                    allocated: false
                },
                {
                    seatNumber: 4,
                    allocated: false
                },
                {
                    seatNumber: 5,
                    allocated: false
                },
                {
                    seatNumber: 6,
                    allocated: false
                },
                {
                    seatNumber: 7,
                    allocated: false
                },
                {
                    seatNumber: 8,
                    allocated: false
                },
                {
                    seatNumber: 9,
                    allocated: false
                },
                {
                    seatNumber: 10,
                    allocated: false
                }
            ],

        },
        {
            row: "E",
            type: "mid",
            seatMap: [
                {
                    seatNumber: 1,
                    allocated: false
                },
                {
                    seatNumber: 2,
                    allocated: false
                },
                {
                    seatNumber: 3,
                    allocated: false
                },
                {
                    seatNumber: 4,
                    allocated: false
                },
                {
                    seatNumber: 5,
                    allocated: false
                },
                {
                    seatNumber: 6,
                    allocated: false
                },
                {
                    seatNumber: 7,
                    allocated: false
                },
                {
                    seatNumber: 8,
                    allocated: false
                },
                {
                    seatNumber: 9,
                    allocated: false
                },
                {
                    seatNumber: 10,
                    allocated: false
                }
            ],

        }
    ]

    const handleSeatClick = (seatRow: any, seatNumber: any) => {

        setSelectedSeats(prevSeat => [...prevSeat, `${seatRow}-${seatNumber}`]);
    }

    const removeSeat = (seat: any)=>{

        setSelectedSeats(prevSeats => prevSeats.filter(o => o != seat))

    }

    return (

        <>
            <div className="hall-container">
                <h2>Hall</h2>
                <div className="">

                    {
                        seats.map((seat, idx) => {
                            return (
                                <div className="" style={{ display: "flex", alignItems: "center", gap: "20px", marginBottom: "20px" }}>
                                    <span>{seat.row}</span>
                                    <div className="row-seats" key={idx}>
                                        {
                                            seat.seatMap.map((seatMap, seatIdx) => {
                                                return (
                                                    <>
                                                        <div className="row-seat" key={seatIdx} onClick={() => handleSeatClick(seat.row, seatMap.seatNumber)}>
                                                            {seatMap.seatNumber}
                                                        </div>
                                                    </>
                                                )
                                            })
                                        }
                                    </div>
                                </div>
                            )
                        })
                    }

                </div>

                <h3>Selected seats</h3>
                <div className="row-seats">
                    {
                        selectedSeats.map((seat, idx) => {
                            const seatArr = seat.split("-")
                            return (
                                <>

                                    <div style={{ position: "relative" }}>
                                        <div className="row-seat" key={idx}>
                                            {seatArr[0]}-{seatArr[1]}
                                        </div>
                                        <div style={{ position: "absolute", top: "-10px" }} onClick={() => removeSeat(seat)}>X</div>
                                    </div>
                                </>
                            )
                        })
                    }
                </div>

            </div>
        </>
    );
}