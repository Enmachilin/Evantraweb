'use client';

import React, { useMemo } from "react"
import { createMap } from "svg-dotted-map"
import { cn } from "../../lib/utils"

interface Marker {
    lat: number
    lng: number
    size?: number
}

export interface DottedMapProps extends React.SVGProps<SVGSVGElement> {
    width?: number
    height?: number
    mapSamples?: number
    markers?: Marker[]
    markerColor?: string
    dotRadius?: number
    className?: string
    style?: React.CSSProperties
}

function DottedMapComponent({
    width = 150,
    height = 75,
    mapSamples = 100, // Minimal default
    markers = [],
    markerColor = "#FF6900",
    dotRadius = 0.4, // Increased for better visibility
    className,
    style,
}: DottedMapProps) {
    // 1. Create the map points only once per config change
    const { points, addMarkers } = useMemo(() => createMap({
        width,
        height,
        mapSamples: Math.min(mapSamples, 500), // Lowered hard cap
    }), [width, height, mapSamples])

    // 2. Process markers
    const processedMarkers = useMemo(() => addMarkers(markers), [addMarkers, markers])

    // 3. ABSURDLY LIGHT RENDERING: 
    // Instead of thousands of individual <circle> DOM nodes, we use a single <path>.
    // This reduces the DOM overhead from O(N) to O(1).
    const mapPath = useMemo(() => {
        return points.map(p => `M${p.x},${p.y} a${dotRadius},${dotRadius} 0 1,0 ${dotRadius * 2},0 a${dotRadius},${dotRadius} 0 1,0 -${dotRadius * 2},0`).join(' ')
    }, [points, dotRadius])

    const markersPath = useMemo(() => {
        return processedMarkers.map(m => {
            const r = m.size || dotRadius;
            return `M${m.x},${m.y} a${r},${r} 0 1,0 ${r * 2},0 a${r},${r} 0 1,0 -${r * 2},0`
        }).join(' ')
    }, [processedMarkers, dotRadius])

    return (
        <svg
            viewBox={`0 0 ${width} ${height}`}
            className={cn("text-gray-500", className)}
            style={{ width: "100%", height: "100%", ...style }}
        >
            {/* All background dots rendered as a SINGLE path */}
            <path d={mapPath} fill="currentColor" />

            {/* All markers rendered as a SINGLE path */}
            <path d={markersPath} fill={markerColor} />
        </svg>
    )
}

export const DottedMap = React.memo(DottedMapComponent)
