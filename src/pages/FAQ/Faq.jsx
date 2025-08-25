import React from "react";

import { Accordion } from "flowbite-react";
import { banner01 } from "../../assets/images/images";

const Faq = () => {
  return (
    <div className="bg-white rounded-2xl py-10 lg:py-20 mb-4 max-w-6xl mx-auto px-4 lg:px-0 home_faq_wrap">
      <div className="pb-0">
        <div>
          <Accordion>
            <Accordion.Panel>
              <Accordion.Title>Can I book a ticket online?</Accordion.Title>
              <Accordion.Content>
                <p className="mb-2 text-gray-500 dark:text-gray-400">
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting industry. Lorem Ipsum has...
                </p>
              </Accordion.Content>
            </Accordion.Panel>
            <Accordion.Panel>
              <Accordion.Title>
                Does the bus make stops along the way?
              </Accordion.Title>
              <Accordion.Content>
                <p className="mb-2 text-gray-500 dark:text-gray-400">
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting industry.
                </p>
              </Accordion.Content>
            </Accordion.Panel>
            <Accordion.Panel>
              <Accordion.Title>
                Are there discounts for children, seniors, and students?
              </Accordion.Title>
              <Accordion.Content>
                <p className="mb-2 text-gray-500 dark:text-gray-400">
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting industry.
                </p>
              </Accordion.Content>
            </Accordion.Panel>
            <Accordion.Panel>
              <Accordion.Title>
                How can I return or exchange a ticket?
              </Accordion.Title>
              <Accordion.Content>
                <p className="mb-2 text-gray-500 dark:text-gray-400">
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting industry.
                </p>
              </Accordion.Content>
            </Accordion.Panel>
            <Accordion.Panel>
              <Accordion.Title>
                Do the buses have Wi-Fi and charging ports?
              </Accordion.Title>
              <Accordion.Content>
                <p className="mb-2 text-gray-500 dark:text-gray-400">
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting industry.
                </p>
              </Accordion.Content>
            </Accordion.Panel>
          </Accordion>
        </div>
      </div>
    </div>
  );
};

export default Faq;
