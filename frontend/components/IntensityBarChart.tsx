'use client';

import * as d3 from 'd3';
import { useEffect, useRef } from 'react';
import { Insight } from '@/types/insight';

export default function IntensityBarChart({ data }: { data: Insight[] }) {
    const ref = useRef<SVGSVGElement>(null);

    useEffect(() => {
        if (!ref.current) return;

        const validData = data.filter(
            (item) => item.country && item.intensity !== null
        );

        const svg = d3.select(ref.current);
        svg.selectAll('*').remove();
        svg.attr('width', 700).attr('height', 400);

        if (validData.length === 0) {
            svg
                .append('text')
                .attr('x', 350)
                .attr('y', 200)
                .attr('text-anchor', 'middle')
                .attr('fill', 'currentColor')
                .style('font-size', '14px')
                .text('No data available');
            return;
        }

        const grouped = d3
            .rollups(
                validData,
                (v) => d3.mean(v, (d) => d.intensity!)!,
                (d) => d.country!
            )
            .sort((a, b) => b[1] - a[1])
            .slice(0, 12);

        const width = 700;
        const height = 400;
        const margin = { top: 20, right: 20, bottom: 80, left: 50 };

        const x = d3
            .scaleBand()
            .domain(grouped.map((d) => d[0]))
            .range([margin.left, width - margin.right])
            .padding(0.3);

        const y = d3
            .scaleLinear()
            .domain([0, d3.max(grouped, (d) => d[1])! * 1.1])
            .range([height - margin.bottom, margin.top]);

        svg
            .append('defs')
            .append('linearGradient')
            .attr('id', 'gradient')
            .attr('x1', '0%')
            .attr('y1', '0%')
            .attr('x2', '0%')
            .attr('y2', '100%')
            .selectAll('stop')
            .data([
                { offset: '0%', color: 'hsl(258, 90%, 56%)' },
                { offset: '100%', color: 'hsl(180, 72%, 68%)' },
            ])
            .enter()
            .append('stop')
            .attr('offset', (d) => d.offset)
            .attr('stop-color', (d) => d.color);

        svg
            .selectAll('rect')
            .data(grouped)
            .enter()
            .append('rect')
            .attr('x', (d) => x(d[0])!)
            .attr('y', (d) => y(d[1]))
            .attr('width', x.bandwidth())
            .attr('height', (d) => height - margin.bottom - y(d[1]))
            .attr('rx', 4)
            .attr('fill', 'url(#gradient)')
            .style('opacity', 0.85)
            .on('mouseover', function () {
                d3.select(this).style('opacity', 1);
            })
            .on('mouseout', function () {
                d3.select(this).style('opacity', 0.85);
            });

        const xAxis = d3.axisBottom(x);
        const yAxis = d3.axisLeft(y).tickFormat((d) => d.toString());

        svg
            .append('g')
            .attr('transform', `translate(0, ${height - margin.bottom})`)
            .call(xAxis)
            .selectAll('text')
            .style('font-size', '12px')
            .style('fill', 'currentColor')
            .attr('transform', 'rotate(-45)')
            .attr('text-anchor', 'end')
            .attr('dx', '-0.5em')
            .attr('dy', '0.5em');

        svg
            .append('g')
            .attr('transform', `translate(${margin.left}, 0)`)
            .call(yAxis)
            .selectAll('text')
            .style('font-size', '12px')
            .style('fill', 'currentColor');
    }, [data]);

    return (
        <div className="w-full overflow-x-auto">
            <svg ref={ref} style={{ minWidth: '700px' }} />
        </div>
    );
}