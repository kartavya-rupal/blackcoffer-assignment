'use client';

import * as d3 from 'd3';
import { useEffect, useRef } from 'react';
import { Insight } from '@/types/insight';

export default function IntensityLineChart({ data }: { data: Insight[] }) {
    const ref = useRef<SVGSVGElement>(null);

    useEffect(() => {
        if (!ref.current) return;

        const svg = d3.select(ref.current);
        svg.selectAll('*').remove();
        svg.attr('width', 700).attr('height', 400);

        const validData = data.filter(
            (item) => item.start_year && item.intensity !== null
        );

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
                (d) => d.start_year!
            )
            .sort((a, b) => a[0] - b[0]);

        const width = 700;
        const height = 400;
        const margin = { top: 20, right: 20, bottom: 40, left: 50 };

        const x = d3
            .scaleLinear()
            .domain(d3.extent(grouped, (d) => d[0]) as [number, number])
            .range([margin.left, width - margin.right]);

        const y = d3
            .scaleLinear()
            .domain([0, d3.max(grouped, (d) => d[1])! * 1.1])
            .range([height - margin.bottom, margin.top]);

        svg
            .append('defs')
            .append('linearGradient')
            .attr('id', 'areaGradient')
            .attr('x1', '0%')
            .attr('y1', '0%')
            .attr('x2', '0%')
            .attr('y2', '100%')
            .selectAll('stop')
            .data([
                { offset: '0%', color: 'hsl(258, 90%, 56%, 0.2)' },
                { offset: '100%', color: 'hsl(180, 72%, 68%, 0.05)' },
            ])
            .enter()
            .append('stop')
            .attr('offset', (d) => d.offset)
            .attr('stop-color', (d) => d.color);

        const area = d3
            .area<[number, number]>()
            .x((d) => x(d[0]))
            .y0(height - margin.bottom)
            .y1((d) => y(d[1]));

        const line = d3
            .line<[number, number]>()
            .x((d) => x(d[0]))
            .y((d) => y(d[1]));

        svg
            .append('path')
            .datum(grouped)
            .attr('fill', 'url(#areaGradient)')
            .attr('d', area);

        svg
            .append('path')
            .datum(grouped)
            .attr('fill', 'none')
            .attr('stroke', 'hsl(258, 90%, 56%)')
            .attr('stroke-width', 2.5)
            .attr('stroke-linejoin', 'round')
            .attr('stroke-linecap', 'round')
            .attr('d', line);

        svg
            .selectAll('circle')
            .data(grouped)
            .enter()
            .append('circle')
            .attr('cx', (d) => x(d[0]))
            .attr('cy', (d) => y(d[1]))
            .attr('r', 4)
            .attr('fill', 'hsl(180, 72%, 68%)')
            .attr('stroke', 'hsl(258, 90%, 56%)')
            .attr('stroke-width', 2)
            .style('opacity', 0.8)
            .on('mouseover', function () {
                d3.select(this).attr('r', 6).style('opacity', 1);
            })
            .on('mouseout', function () {
                d3.select(this).attr('r', 4).style('opacity', 0.8);
            });

        const xAxis = d3.axisBottom(x).tickFormat(d3.format('d'));
        const yAxis = d3.axisLeft(y).tickFormat((d) => d.toString());

        svg
            .append('g')
            .attr('transform', `translate(0, ${height - margin.bottom})`)
            .call(xAxis)
            .selectAll('text')
            .style('font-size', '12px')
            .style('fill', 'currentColor');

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