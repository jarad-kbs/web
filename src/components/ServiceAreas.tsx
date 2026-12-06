import React from 'react';
import Container from './ui/Container';
import Section from './ui/Section';
import { MapPin } from 'lucide-react';

export default function ServiceAreas() {
  const areas = [
    {
      name: 'Portland Metro and West Hills',
      description:
        'Beaver conflict solutions for Portland neighborhoods, parks, and hillside properties',
    },
    {
      name: 'Tualatin River Watershed',
      description:
        'Coexistence and restoration work across the Tualatin River basin and its tributaries',
    },
    {
      name: 'Johnson Creek Watershed',
      description:
        'Flooding prevention and habitat protection throughout the Johnson Creek system',
    },
  ];

  return (
    <Section id="service-areas" backgroundColor="white">
      <Container>
        <div className="mb-16 pl-4 md:pl-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Service Areas
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl">
            Beaver coexistence services throughout the Portland, Oregon metro area and
            surrounding watersheds
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pl-4 md:pl-8">
          {areas.map((area) => (
            <div
              key={area.name}
              className="bg-gray-100 rounded-lg p-6 shadow-md hover:shadow-xl transition-shadow"
            >
              <div className="flex items-start gap-3">
                <div className="bg-orange-500 rounded-sm flex-shrink-0 mt-1 p-1">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{area.name}</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">{area.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
